(function(){
    'use strict'
angular.module('MenuApp').component('itemsList',{
    templateUrl:'items_list.html',
    //controller:compoctrl ,
    bindings:{
        items:'<',
        title:'<'
          
    }
});


})()