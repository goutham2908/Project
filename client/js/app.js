angular.module('adminApp', ['ngRoute'])
    .config(['$routeProvider', function($routeProvider) {
        $routeProvider
            .when('/', {
                templateUrl: 'templates/home.html',
                controller: 'HomeController'
            })
            .when('/login', {
                templateUrl: 'templates/login.html',
                controller: 'LoginController'
            })
            .when('/users', {
                templateUrl: 'templates/users.html',
                controller: 'UsersController',
                resolve: {
                    auth: ['AuthService', function(AuthService) {
                        return AuthService.checkAuth();
                    }]
                }
            })
            .when('/admin', {
                templateUrl: 'templates/admin.html',
                controller: 'AdminController',
                resolve: {
                    auth: ['AuthService', function(AuthService) {
                        return AuthService.checkAdmin();
                    }]
                }
            })
            .otherwise({ redirectTo: '/' });
    }])
    .constant('API_URL', 'http://localhost:3000/api');