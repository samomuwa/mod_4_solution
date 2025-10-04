(function () {
angular.module('MenuApp',).controller('items_ctrl',items_ctrl);
items_ctrl.$inject=['MenuDataService','items']
function items_ctrl(MenuDataService,items,title){
    var ctrl=this;
    ctrl.itemsList=items.data.menu_items;
    ctrl.title=items.data.category.name;
    //ctrl.title=items.data.category.name
}
})()