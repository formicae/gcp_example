var assert = require('assert');
var request = require('supertest');
var app = require('../app');

describe('GET /health_check', function () {
  it('responds with 200 and a success message', function (done) {
    request(app)
      .get('/health_check')
      .expect(200)
      .end(function (err, res) {
        if (err) return done(err);
        assert.strictEqual(res.text, 'health check success!');
        done();
      });
  });
});
