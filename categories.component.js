(function(){
    'use strict'
angular.module('MenuApp').component('categories',{
    templateUrl:'category_list.html',
    //controller:compoctrl ,
    bindings:{
        items:'<',
        titlex:'<'
          
    }
});


})()