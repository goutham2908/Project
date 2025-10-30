angular.module('adminApp')
    .service('AuthService', ['$http', '$q', 'API_URL', function($http, $q, API_URL) {
        var currentUser = null;

        return {
            login: function(credentials) {
                return $http.post(API_URL + '/users/login', credentials)
                    .then(function(response) {
                        currentUser = response.data.user;
                        localStorage.setItem('token', response.data.token);
                        localStorage.setItem('user', JSON.stringify(currentUser));
                        return currentUser;
                    });
            },

            logout: function() {
                currentUser = null;
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            },

            getCurrentUser: function() {
                if (!currentUser) {
                    var stored = localStorage.getItem('user');
                    currentUser = stored ? JSON.parse(stored) : null;
                }
                return currentUser;
            },

            isAuthenticated: function() {
                return !!this.getCurrentUser();
            },

            isAdmin: function() {
                var user = this.getCurrentUser();
                return user && user.role === 'admin';
            },

            checkAuth: function() {
                var deferred = $q.defer();
                if (this.isAuthenticated()) {
                    deferred.resolve();
                } else {
                    deferred.reject('Not authenticated');
                }
                return deferred.promise;
            },

            checkAdmin: function() {
                var deferred = $q.defer();
                if (this.isAdmin()) {
                    deferred.resolve();
                } else {
                    deferred.reject('Not authorized');
                }
                return deferred.promise;
            },

            getToken: function() {
                return localStorage.getItem('token');
            }
        };
    }]);