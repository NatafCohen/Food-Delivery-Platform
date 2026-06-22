#ifndef STATUS_CODES_H
#define STATUS_CODES_H
using namespace std;
#include "IStatusCode.h"

// Concrete status code classes that implement the IStatusCode interface
class OkStatus : public IStatusCode {
public:
    string toString() const override { return "200 Ok\n\n"; }
};

class CreatedStatus : public IStatusCode {
public:
    string toString() const override { return "201 Created\n"; }
};

class NoContentStatus : public IStatusCode {
public:
    string toString() const override { return "204 No Content\n"; }
};

class BadRequestStatus : public IStatusCode {
public:
    string toString() const override { return "400 Bad Request\n"; }
};

class NotFoundStatus : public IStatusCode {
public:
    string toString() const override { return "404 Not Found\n"; }
};

// Namespace to hold status code instances for easy access throughout the application
namespace Status {
    inline const OkStatus OK;
    inline const CreatedStatus CREATED;
    inline const NoContentStatus NO_CONTENT;
    inline const BadRequestStatus BAD_REQUEST;
    inline const NotFoundStatus NOT_FOUND;
}

#endif