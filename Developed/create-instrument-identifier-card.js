'use strict';

const args = require('minimist')(process.argv.slice(2));
var cybersourceRestApi = require('cybersource-rest-client');
require('dotenv').config();
var path = require('path');	
var configFile = args.config || 'Configuration.js'; // if node argument --config = 'Resources/852001001/Configuration.js' present, then load that input file
var filePath = path.resolve(configFile);
var { configuration } = require(filePath);	// destructor to destruct the configuration object.

function create_instrument_identifier_card(callback) {
	var profileid = '93B32398-AD51-4CC2-A682-EA3E93614EB1';

	try {
		var configObject = new configuration();
		var apiClient = new cybersourceRestApi.ApiClient();
		var requestObj = new cybersourceRestApi.PostInstrumentIdentifierRequest();


		var card = new cybersourceRestApi.TmsEmbeddedInstrumentIdentifierCard();
		card.number = '2222630000001125';
		requestObj.card = card;

		var opts = [];


		var instance = new cybersourceRestApi.InstrumentIdentifierApi(configObject, apiClient);
		console.log('\n requestObj : \n' + JSON.stringify(requestObj, null, 2));
		
		instance.postInstrumentIdentifier(requestObj, opts, function (error, data, response) {
			if (error) {
				console.log('\nError : ' + JSON.stringify(error));
			}
			else if (data) {
				console.log('\nData : ' + JSON.stringify(data));
			}

			console.log('\nResponse : ' + JSON.stringify(response));
			console.log('\nResponse Code of Create an Instrument Identifier : ' + JSON.stringify(response['status']));
			var status = response['status'];
			write_log_audit(status);
			callback(error, data, response, error);
		});
	}
	catch (error) {
		console.log('\nException on calling the API : ' + error);
	}
}

function write_log_audit(status) {
	var filename = path.basename(__filename).split(".")[0];
	console.log(`[Sample Code Testing] [${filename}] ${status}`);
}

if (require.main === module) {
	create_instrument_identifier_card(function () {
		console.log('\nPostInstrumentIdentifier for network token end.');
	});
}
module.exports.create_instrument_identifier_card = create_instrument_identifier_card;