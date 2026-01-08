angular.module('waApp', [])
  .controller('FormCtrl', ['$http', function($http) {
    const vm = this;
    vm.form = { to: '', message: '' };
    vm.status = null;

    vm.send = function() {
      vm.status = { sending: true };
      $http.post('/api/send', vm.form).then(function(res) {
        vm.status = { success: true, resp: res.data };
      }).catch(function(err) {
        vm.status = { error: true, details: err.data || err.statusText };
      });
    };
  }]);
