public with sharing class jobApplicationTrackerApexController {

  @AuraEnabled(cacheable=true)
    public static Map<String, Integer> getStatus() {
      Map<String, Integer> result = New Map<String, Integer>();

      result.put('totalApplications',[SELECT Count() FROM Job_Application__c]);

      result.put('totalInterviews',[SELECT Count() FROM Interview__c]);

      result.put('totalOffers',[SELECT Count() FROM Offer__c]);

      return result;

    }

    
}