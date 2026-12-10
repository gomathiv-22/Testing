const request=require('supertest');
const app=require('./App');

test("Home page",async()=>{
    const response=await request(app).get('/');
    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Application Running');
});