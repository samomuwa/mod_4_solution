(function(){
    'use strict';
angular.module('data').service('MenuDataService', MenuDataService);

function MenuFactory() {
  var factory = function () {
    return new MenuDataService();
  };

  return factory;
}


MenuDataService.$inject=['$http'];
function MenuDataService($http){
    var sv=this;
    
    sv.getAllCategories =function(){
         var response=  $http({
                url:'https://coursera-jhu-default-rtdb.firebaseio.com/categories.json',

            })

            return response;
        }

    sv.getItemsForCategory = function(categoryShortName){
           var response=  $http({
                url:'https://coursera-jhu-default-rtdb.firebaseio.com/menu_items/'+categoryShortName+'.json',
                

            });

            return response;
        }
    
}


})();