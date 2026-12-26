const cassandra = require("cassandra-driver");

const keyspace = "aynalem";

cassandra_client = new cassandra.Client({
    contactPoints: ['127.0.0.1:9042'],
    keyspace: keyspace,
    localDataCenter: 'datacenter1'
});

class CassandraDB {

    async insertMessage(queryInsert, params = []) {
        try {    
            const result = await cassandra_client.execute(queryInsert, params, { prepare: true });    
            return true;
        } catch (err) {
            return false;
        }
  
    }

}

module.exports = CassandraDB;