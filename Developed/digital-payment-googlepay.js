'use strict';

const args = require('minimist')(process.argv.slice(2));
var cybersourceRestApi = require('cybersource-rest-client');
require('dotenv').config();
var path = require('path');	
var configFile = args.config || 'Configuration.js'; // if node argument --config = 'Resources/852001001/Configuration.js' present, then load that input file
var filePath = path.resolve(configFile);
var { configuration } = require(filePath);	// destructor to destruct the configuration object.

function digital_payment_googlepay(callback, enable_capture) {
	try {
		var configObject = new configuration();
		var apiClient = new cybersourceRestApi.ApiClient();
		var requestObj = new cybersourceRestApi.CreatePaymentRequest();

		var clientReferenceInformation = new cybersourceRestApi.Ptsv2paymentsClientReferenceInformation();
		clientReferenceInformation.code = 'CODE_1231223';
		requestObj.clientReferenceInformation = clientReferenceInformation;

		var processingInformation = new cybersourceRestApi.Ptsv2paymentsProcessingInformation();
		processingInformation.capture = true;
/*
		if (enable_capture === true) {
			requestObj.processingInformation.capture = true;
		}
			*/ 
		processingInformation.paymentSolution = '012';
		requestObj.processingInformation = processingInformation;

		var paymentInformation = new cybersourceRestApi.Ptsv2paymentsPaymentInformation();
		var paymentInformationFluidData	= new cybersourceRestApi.Ptsv2paymentsPaymentInformationFluidData();
		paymentInformationFluidData.value = "eyJzaWduYXR1cmUiOiJNRVVDSUM2OTF3YmJSU0FKNzBGZnJUNWN4b211a2QvbWRuU0FmeUZRREc5YlZYdVBBaUVBelV0NVNFemFWblBIOWpQL3pIb205bGdQNytLS3Y3M1dzblBRYWNFcFpXMFx1MDAzZCIsInByb3RvY29sVmVyc2lvbiI6IkVDdjEiLCJzaWduZWRNZXNzYWdlIjoie1wiZW5jcnlwdGVkTWVzc2FnZVwiOlwiYUphVkdXSHFCT3JCQ0ZVeDdHRlZPdUJoZmVRb3ZLVlY1OUZiK20yelR0M3JxWC8yREVNUnAxYUlMRCtqbmlBR0JLWWwvMktXckJOZlQwVWRXNkJITUxIdzJuYnhBckRCTTV6V0lWRDJtMW14MFdVQUZaWnZnNFhENWMzMUxBL0JrMFVhT0VkSUx4VjYyRGI3L0VJS3pOUTVkVzhTY21NdU1JWW9PUFlNOUlkY1QxbDZzVEtYcXdNaHRSQVFlbEdzWlE2VEp5RTdTbFpXbE5jQ2ZpYkY0TXJJUDRBV1NaMHVnbml5enh2c3pwNER3ZFk5cGxVUXROeTRRNmF2cGQxQjFZNXlZVVFITDRuUDVTZjRxVXRiZ1pmQ1llaktoeHhUZU1lcVlwY3dKR3NhSFkrRmc4QzczbnY1YjhDZXBJdHhyQmN0MDBkc1lOalNkSDZWQzNSSTJ2ZExDT2tXSXVQNThRVmJrYTNuQkhPMThpUXVhN3VTcmxUTlM5NGdMcjdSeTVYUjZQbkR3K2JINWRWRkhQWW1FeE9OVDlELzZrSGxmeWZOeHF1NlwiLFwiZXBoZW1lcmFsUHVibGljS2V5XCI6XCJCTXVRVmJEbFU4a1VDeGVxWk4rTVRVOXkvZktlbHpNQjd2MldIUHVlNEM5UjVpREJNSTFPUXkzbUQ2S1JkVjVONzRDeFVCbm9xRGJRMzRCZU1RZnU2bFFcXHUwMDNkXCIsXCJ0YWdcIjpcImpaV043c0E2VWdNcFJJT1lLM2ZZSFZsTTl0bjdHUTEwSkVKSzZjcW1vd0lcXHUwMDNkXCJ9In0=";
											
		
		paymentInformation.fluidData = paymentInformationFluidData;
/*
		var paymentInformationTokenizedCard = new cybersourceRestApi.Ptsv2paymentsPaymentInformationTokenizedCard();
		paymentInformationTokenizedCard.number = '4111111111111111';
		paymentInformationTokenizedCard.expirationMonth = '12';
		paymentInformationTokenizedCard.expirationYear = '2020';
		paymentInformationTokenizedCard.cryptogram = 'EHuWW9PiBkWvqE5juRwDzAUFBAk=';
		paymentInformationTokenizedCard.transactionType = '1';
		paymentInformation.tokenizedCard = paymentInformationTokenizedCard;
*/
		requestObj.paymentInformation = paymentInformation;
//
		var orderInformation = new cybersourceRestApi.Ptsv2paymentsOrderInformation();
		var orderInformationAmountDetails = new cybersourceRestApi.Ptsv2paymentsOrderInformationAmountDetails();
		orderInformationAmountDetails.totalAmount = '1.00';
		orderInformationAmountDetails.currency = process.env.TXN_CURRENCY;
		orderInformation.amountDetails = orderInformationAmountDetails;

		var orderInformationBillTo = new cybersourceRestApi.Ptsv2paymentsOrderInformationBillTo();
		orderInformationBillTo.firstName = 'Paul';
		orderInformationBillTo.lastName = 'Maesor';
		orderInformationBillTo.address1 = 'A136, 16/F, Gateway 5';
		orderInformationBillTo.locality = 'Harbour City';
		orderInformationBillTo.administrativeArea = 'KT';
		orderInformationBillTo.postalCode = '000000';
		orderInformationBillTo.country = 'HK';
		orderInformationBillTo.email = 'paul.maesor@fiserv.com';
		orderInformationBillTo.phoneNumber = '64327113';
		orderInformation.billTo = orderInformationBillTo;






		requestObj.orderInformation = orderInformation;

		console.log('\n requestObj : \n' + JSON.stringify(requestObj, null, 2));


		var instance = new cybersourceRestApi.PaymentsApi(configObject, apiClient);

		instance.createPayment(requestObj, function (error, data, response) {
			if (error) {
				console.log('\nError : ' + JSON.stringify(error));
			}
			else if (data) {
				console.log('\nData : ' + JSON.stringify(data));
			}

			console.log('\nResponse : ' + JSON.stringify(response));
			console.log('\nResponse Code of Process a Payment : ' + JSON.stringify(response['status']));
			var status = response['status'];
			write_log_audit(status);
			callback(error, data, response);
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
	digital_payment_googlepay(function () {
		console.log('\nCreatePayment end.');
	});
}
module.exports.digital_payment_googlepay = digital_payment_googlepay;