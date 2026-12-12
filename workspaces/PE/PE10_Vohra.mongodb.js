use('sample_restaurants');

// Task 1: Display all documents
db.restaurants.find();

// Task 2: Display specified fields
db.restaurants.find({}, {
    restaurant_id: 1,
    name: 1,
    borough: 1,
    cuisine: 1,
    _id: 0
});