angular.module('adminApp')
    .controller('AdminController', ['$scope', 'UserService', 
        function($scope, UserService) {
            $scope.users = [];
            $scope.availablePrivileges = [];
            $scope.selectedUser = null;
            $scope.loading = true;
            $scope.error = null;

            function loadUsers() {
                UserService.getAllUsers()
                    .then(function(users) {
                        $scope.users = users;
                        $scope.loading = false;
                    })
                    .catch(function(error) {
                        $scope.error = 'Error loading users';
                        $scope.loading = false;
                    });
            }

            function loadPrivileges() {
                UserService.getAvailablePrivileges()
                    .then(function(privileges) {
                        $scope.availablePrivileges = privileges;
                    })
                    .catch(function(error) {
                        $scope.error = 'Error loading privileges';
                    });
            }

            $scope.selectUser = function(user) {
                $scope.selectedUser = user;
            };

            $scope.updatePrivileges = function() {
                if (!$scope.selectedUser) return;

                $scope.loading = true;
                UserService.updateUserPrivileges($scope.selectedUser._id, $scope.selectedUser.privileges)
                    .then(function(response) {
                        $scope.loading = false;
                        loadUsers(); // Refresh user list
                    })
                    .catch(function(error) {
                        $scope.error = 'Error updating privileges';
                        $scope.loading = false;
                    });
            };

            loadUsers();
            loadPrivileges();
        }
    ]);