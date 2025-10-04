(function(){
    'use strict'
angular.module('MenuApp').component('itemscompo',{
    templateUrl:'items_list.html',
    controller:itemsctrl ,
    bindings:{
        categoryLabel:'<',
        title:'<'
          
    }
});
itemsctrl.$inject=['MenuDataService']
function itemsctrl(MenuDataService){
    var ctrl=this;
    var sv = MenuDataService;
    ctrl.$getitems=function(cat_label){
        console.log('items ctrl')
        sv.getItemsForCategory(cat_label).then(function(d){
            ctrl.items=d.data;
            console.log('in compo',ctrl.cats)
        })
    }
}

})()