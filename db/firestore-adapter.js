// MezquitalConecta · Capa de persistencia híbrida (Firebase Cloud Firestore + Firebase Storage + localStorage + BroadcastChannel)
(function (window) {
  "use strict";

  var DEFAULT_FIREBASE_CONFIG = {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  };

  function hasValidConfig(cfg) {
    return Boolean(cfg && cfg.apiKey && cfg.projectId && cfg.appId);
  }

  function createCloudAdapter(customConfig) {
    var cfg = Object.assign({}, DEFAULT_FIREBASE_CONFIG, customConfig || window.MEZQUITAL_FIREBASE_CONFIG || {});
    var ready = false;
    var db = null;
    var storage = null;

    function init() {
      if (ready && db) return db;
      if (!hasValidConfig(cfg)) return null;
      if (typeof window.firebase === "undefined" || !window.firebase.apps) return null;
      try {
        var app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(cfg);
        db = window.firebase.firestore(app);
        if (typeof window.firebase.storage === "function") {
          storage = window.firebase.storage(app);
        }
        ready = true;
        return db;
      } catch (e) {
        console.error("Error inicializando Firebase:", e);
        return null;
      }
    }

    function syncUserProfile(user) {
      var firestore = init();
      if (!firestore || !user || !user.email) return Promise.resolve(false);
      var docId = encodeURIComponent(user.email.trim().toLowerCase());
      return firestore
        .collection("usuarios")
        .doc(docId)
        .set(
          {
            fullName: user.fullName || "",
            email: user.email.trim().toLowerCase(),
            passwordHash: user.passwordHash || "",
            passwordSalt: user.passwordSalt || "",
            passwordUpdatedAt: user.passwordUpdatedAt || "",
            origin: user.origin || "",
            cp: user.cp || "",
            street: user.street || "",
            location: user.location || "",
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        )
        .then(function () { return true; })
        .catch(function (err) {
          console.error("Error sincronizando perfil en Firestore:", err);
          return false;
        });
    }

    async function upsertProduct(product) {
      var firestore = init();
      if (!firestore || !product) return false;

      var productId = product.id || firestore.collection("productos").doc().id;
      product.id = productId;

      var rawImage = product.imageUrl || product.imagen || "";
      var finalImageUrl = rawImage;

      try {
        if (rawImage && typeof rawImage === "string" && rawImage.indexOf("data:") === 0) {
          if (storage && typeof storage.ref === "function") {
            try {
              var storageRef = storage.ref().child("productos/" + productId + ".jpg");
              var snapshot = await storageRef.putString(rawImage, "data_url");
              finalImageUrl = await snapshot.ref.getDownloadURL();
            } catch (bucketErr) {
              var altBucket = "";
              if (cfg.storageBucket && cfg.storageBucket.indexOf(".appspot.com") !== -1) {
                altBucket = "gs://" + cfg.storageBucket.replace(".appspot.com", ".firebasestorage.app");
              } else if (cfg.storageBucket && cfg.storageBucket.indexOf(".firebasestorage.app") !== -1) {
                altBucket = "gs://" + cfg.storageBucket.replace(".firebasestorage.app", ".appspot.com");
              }
              if (altBucket && typeof window.firebase.storage === "function") {
                try {
                  var altStorage = window.firebase.storage(window.firebase.app(), altBucket);
                  var altRef = altStorage.ref().child("productos/" + productId + ".jpg");
                  var altSnap = await altRef.putString(rawImage, "data_url");
                  finalImageUrl = await altSnap.ref.getDownloadURL();
                } catch (altErr) {
                  // Respaldo: conservar data URL comprimida si Storage no está habilitado o devuelve error
                  finalImageUrl = rawImage;
                }
              } else {
                finalImageUrl = rawImage;
              }
            }
          } else {
            finalImageUrl = rawImage;
          }
        }

        var serverTs =
          window.firebase &&
          window.firebase.firestore &&
          window.firebase.firestore.FieldValue &&
          typeof window.firebase.firestore.FieldValue.serverTimestamp === "function"
            ? window.firebase.firestore.FieldValue.serverTimestamp()
            : new Date().toISOString();

        var canonicalQrUrl = product.qrUrl || ("https://rpcristian34-ship-it.github.io/MezquitalConecta/?producto=" + encodeURIComponent(productId));
        var canonicalQrCode = product.qrCode || ("MC-" + String(productId).toUpperCase());
        var productToSave = Object.assign({}, product, {
          id: productId,
          qrCode: canonicalQrCode,
          qrUrl: canonicalQrUrl,
          imageUrl: finalImageUrl,
          imagen: finalImageUrl,
          updatedAt: serverTs
        });

        await firestore.collection("productos").doc(String(productId)).set(productToSave, { merge: true });
        console.log("¡Producto sincronizado con éxito en Firestore!", productId);

        try {
          localStorage.removeItem("pending_product_" + productId);
        } catch (e) {}

        return true;
      } catch (error) {
        console.error("Error al guardar el producto en Firestore, guardando localmente:", error);
        try {
          localStorage.setItem("pending_product_" + productId, JSON.stringify(product));
        } catch (e) {}
        return false;
      }
    }

    function deleteProduct(productId) {
      var firestore = init();
      if (!firestore || !productId) return Promise.resolve(false);
      return firestore
        .collection("productos")
        .doc(String(productId))
        .delete()
        .then(function () { return true; })
        .catch(function (err) {
          console.error("Error eliminando producto en Firestore:", err);
          return false;
        });
    }

    function upsertChat(chat) {
      var firestore = init();
      if (!firestore || !chat || !chat.id) return Promise.resolve(false);
      return firestore
        .collection("chats_privados")
        .doc(String(chat.id))
        .set(
          Object.assign({}, chat, {
            updatedAt: new Date().toISOString()
          }),
          { merge: true }
        )
        .then(function () { return true; })
        .catch(function (err) {
          console.error("Error sincronizando chat en Firestore:", err);
          return false;
        });
    }

    function subscribeProducts(onUpdate) {
      var firestore = init();
      if (!firestore || typeof onUpdate !== "function") return null;
      try {
        return firestore.collection("productos").onSnapshot(
          function (snap) {
            var items = [];
            snap.forEach(function (doc) {
              var data = doc.data() || {};
              var resolvedUrl = data.imageUrl || data.imagen || data.thumbDataUrl || "";
              items.push(
                Object.assign({}, data, {
                  id: doc.id,
                  imageUrl: resolvedUrl,
                  imagen: resolvedUrl
                })
              );
            });
            onUpdate(items);
          },
          function (err) {
            console.error("Error en escucha en tiempo real de productos:", err);
          }
        );
      } catch (e) {
        console.error("No se pudo iniciar onSnapshot en productos:", e);
        return null;
      }
    }

    function fetchProducts() {
      var firestore = init();
      if (!firestore) return Promise.resolve(null);
      return firestore
        .collection("productos")
        .get()
        .then(function (snap) {
          var items = [];
          snap.forEach(function (doc) {
            var data = doc.data() || {};
            var resolvedUrl = data.imageUrl || data.imagen || data.thumbDataUrl || "";
            items.push(
              Object.assign({}, data, {
                id: doc.id,
                imageUrl: resolvedUrl,
                imagen: resolvedUrl
              })
            );
          });
          return items;
        })
        .catch(function (err) {
          console.error("Error obteniendo productos de Firestore:", err);
          return null;
        });
    }

    function fetchUserChats(userEmail) {
      var firestore = init();
      if (!firestore || !userEmail) return Promise.resolve(null);
      var me = userEmail.trim().toLowerCase();
      return firestore
        .collection("chats_privados")
        .where("participants", "array-contains", me)
        .get()
        .then(function (snap) {
          var items = [];
          snap.forEach(function (doc) {
            items.push(Object.assign({ id: doc.id }, doc.data()));
          });
          return items;
        })
        .catch(function (err) {
          console.error("Error obteniendo chats de Firestore:", err);
          return null;
        });
    }

    return {
      isConfigured: function () { return hasValidConfig(cfg); },
      init: init,
      syncUserProfile: syncUserProfile,
      upsertProduct: upsertProduct,
      deleteProduct: deleteProduct,
      upsertChat: upsertChat,
      fetchProducts: fetchProducts,
      subscribeProducts: subscribeProducts,
      fetchUserChats: fetchUserChats
    };
  }

  window.MEZQUITAL_DB = createCloudAdapter();
})(window);
