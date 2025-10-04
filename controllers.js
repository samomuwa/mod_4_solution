(function () {
angular.module('MenuApp',).controller('category_stat_ctrl',category_stat_ctrl);
category_stat_ctrl.$inject=['MenuDataService','categoryList']
function category_stat_ctrl(MenuDataService,categoryList){
    var ctrl=this;
    ctrl.categoryList=categoryList.data;

}
})()