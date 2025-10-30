angular.module('adminApp')
    .service('UserService', ['$http', 'API_URL', 'AuthService', function($http, API_URL, AuthService) {
        function getAuthHeaders() {
            return {
                headers: {
                    'Authorization': 'Bearer ' + AuthService.getToken()
                }
            };
        }

        return {
            getAllUsers: function() {
                return $http.get(API_URL + '/admin/users', getAuthHeaders())
                    .then(function(response) {
                        return response.data;
                    });
            },

            getAvailablePrivileges: function() {
                return $http.get(API_URL + '/admin/privileges', getAuthHeaders())
                    .then(function(response) {
                        return response.data;
                    });
            },

            updateUserPrivileges: function(userId, privileges) {
                return $http.put(API_URL + '/admin/users/' + userId + '/privileges', 
                    { privileges: privileges },
                    getAuthHeaders()
                ).then(function(response) {
                    return response.data;
                });
            },

            getUserProfile: function() {
                return $http.get(API_URL + '/users/profile', getAuthHeaders())
                    .then(function(response) {
                        return response.data;
                    });
            }
        };
    }]);