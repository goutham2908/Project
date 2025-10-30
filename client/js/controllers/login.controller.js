angular.module('adminApp')
    .controller('LoginController', ['$scope', '$location', 'AuthService', 
        function($scope, $location, AuthService) {
            $scope.credentials = {
                username: '',
                password: ''
            };

            $scope.error = null;

            $scope.login = function() {
                AuthService.login($scope.credentials)
                    .then(function(user) {
                        if (user.role === 'admin') {
                            $location.path('/admin');
                        } else {
                            $location.path('/users');
                        }
                    })
                    .catch(function(error) {
                        $scope.error = 'Invalid username or password';
                    });
            };
        }
    ]);