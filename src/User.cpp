#include "User.h"
#include <string>
using namespace std;

// Constructor implementation:
// Initializes a User object using an int userId.
User::User(int userId) {
    this -> id = userId;
}

// Getter for id 
int User::getId() {
    return id;
}

// Getter for watched products
const set<int>& User::getWatched() {
    return watched;
}

//Add product to the watched list
void User::addProduct(int productId) {
    watched.insert(productId);
}

//remove product to the watched list
void User::removeProduct(int productId) {
    watched.erase(productId);
}


// Check if product was already watched
bool User::hasWatched(int productId) {
    return watched.count(productId) > 0;
}