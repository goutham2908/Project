angular.module('adminApp')
    .controller('UsersController', ['$scope', 'UserService', 'AuthService',
        function($scope, UserService, AuthService) {
            $scope.currentUser = null;
            $scope.loading = true;
            $scope.error = null;

            function loadProfile() {
                UserService.getUserProfile()
                    .then(function(user) {
                        $scope.currentUser = user;
                        $scope.loading = false;
                    })
                    .catch(function(error) {
                        $scope.error = 'Error loading profile';
                        $scope.loading = false;
                    });
            }

            loadProfile();
        }
    ]);