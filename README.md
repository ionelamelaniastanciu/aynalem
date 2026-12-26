# aynalem
Aynalem Website

This is my website presentation.

Technologies:
- EJS, Javascript, HTML, CSS to create the frontend features 
- NodeJS for the part of the server 
- Cassandra database

If you want to use the code, you must create a Docker container with a Cassandra image and run these commands in order to have a table to store the messages from the clients.

CREATE KEYSPACE IF NOT EXISTS aynalem WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1} AND durable_writes = true;

CREATE TABLE IF NOT EXISTS aynalem.contact_messages(
    id uuid,
    email text,
    phone_number text,
    message text,
    date_msg text,
    PRIMARY KEY (id)
);

*** The next commit will contain a cookie for GDPR consent.
