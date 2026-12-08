// MezquitalConecta · Capa de persistencia híbrida (Firebase Cloud Firestore + localStorage + BroadcastChannel)
// Coloca tus credenciales reales de Firebase Console en MEZQUITAL_FIREBASE_CONFIG antes de activar la nube.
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

    function init() {
      if (ready && db) return db;
      if (!hasValidConfig(cfg)) return null;
      if (typeof window.firebase === "undefined" || !window.firebase.apps) return null;
      try {
        var app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(cfg);
        db = window.firebase.firestore(app);
        ready = true;
        return db;
      } catch (e) {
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
            origin: user.origin || "",
            cp: user.cp || "",
            street: user.street || "",
            location: user.location || "",
            updatedAt: new Date().toISOString()
          },
          { merge: true }
        )
        .then(function () { return true; })
        .catch(function () { return false; });
    }

    function upsertProduct(product) {
      var firestore = init();
      if (!firestore || !product || !product.id) return Promise.resolve(false);
      return firestore
        .collection("productos")
        .doc(String(product.id))
        .set(
          Object.assign({}, product, {
            updatedAt: new Date().toISOString()
          }),
          { merge: true }
        )
        .then(function () { return true; })
        .catch(function () { return false; });
    }

    function deleteProduct(productId) {
      var firestore = init();
      if (!firestore || !productId) return Promise.resolve(false);
      return firestore
        .collection("productos")
        .doc(String(productId))
        .delete()
        .then(function () { return true; })
        .catch(function () { return false; });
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
        .catch(function () { return false; });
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
            items.push(Object.assign({ id: doc.id }, doc.data()));
          });
          return items;
        })
        .catch(function () { return null; });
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
        .catch(function () { return null; });
    }

    return {
      isConfigured: function () { return hasValidConfig(cfg); },
      init: init,
      syncUserProfile: syncUserProfile,
      upsertProduct: upsertProduct,
      deleteProduct: deleteProduct,
      upsertChat: upsertChat,
      fetchProducts: fetchProducts,
      fetchUserChats: fetchUserChats
    };
  }

  window.MEZQUITAL_DB = createCloudAdapter();
})(window);
