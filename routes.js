(function () {
'use strict';

angular.module('MenuApp')
.config(RoutesConfig);

RoutesConfig.$inject = ['$stateProvider', '$urlRouterProvider'];
function RoutesConfig($stateProvider, $urlRouterProvider) {

  // Redirect to home page if no other URL matches
  $urlRouterProvider.otherwise('/');

  // *** Set up UI states ***
  $stateProvider

  // Home page
  .state('home', {
    url: '/',
    templateUrl: 'home.html',
    // resolve: {
    //   categorylist: ['MenuDataService', function (MenuDataService) {
    //     return MenuDataService.getAllCategories().then(function(d){return d.data});
    //   }]
    // }
  })
  .state('categories', {
    url: '/categories',
    templateUrl: 'category.html',
     controller: 'category_stat_ctrl as catList_ctrl',
     resolve: {
       categoryList: ['MenuDataService', function (MenuDataService) {return MenuDataService.getAllCategories(); }]
     }
  })
  .state('items', {
    url: '/items/:catLabel',
    templateUrl: 'items.html',
    controller: 'items_ctrl as it',
    
    resolve: {
      items: ['$stateParams', 'MenuDataService', function ($stateParams, MenuDataService) {
        return MenuDataService.getItemsForCategory($stateParams.catLabel) }],
     
    }
  });
// 
}

})();
