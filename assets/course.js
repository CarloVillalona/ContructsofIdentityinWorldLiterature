// PHDENG 3317 · turns "Day N" into calendar dates once Session 1 is set.
// To set the dates, type the date of Session 1 below as 'YYYY-MM-DD', e.g. '2027-01-09'.
var SESSION1 = '';

(function () {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(SESSION1)) return;
  var p = SESSION1.split('-'), start = new Date(+p[0], +p[1] - 1, +p[2]);
  var D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmt(n) {
    var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + n - 1);
    return D[d.getDay()] + ', ' + d.getDate() + ' ' + M[d.getMonth()] + ' ' + d.getFullYear();
  }
  [].forEach.call(document.querySelectorAll('[data-day]'), function (el) {
    var n = +el.getAttribute('data-day');
    el.textContent = 'Day ' + n + ' (' + fmt(n) + ')';
  });
  var note = document.getElementById('startnote');
  if (note) note.textContent = 'Session 1 is on ' + fmt(1) + '.';
})();
