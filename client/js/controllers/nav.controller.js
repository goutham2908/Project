angular.module('adminApp')
    .controller('NavController', ['$scope', '$location', 'AuthService', 
        function($scope, $location, AuthService) {
            $scope.isAuthenticated = AuthService.isAuthenticated;
            $scope.isAdmin = AuthService.isAdmin;

            $scope.logout = function() {
                AuthService.logout();
                $location.path('/login');
            };
        }
    ]);