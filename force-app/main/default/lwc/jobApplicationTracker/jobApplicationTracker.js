import { LightningElement, wire } from 'lwc';
import getStatus from '@salesforce/apex/jobApplicationTrackerApexController.getStatus';
export default class JobApplicationTracker extends LightningElement {

totalApplications = 0;
totalInterviews = 0;
totalOffers = 0;

    @wire(getStatus)
    wiredStatus({ error, data}) {
        if (data) {
            this.totalApplications = data.totalApplications;
            this.totalInterviews = data.totalInterviews;
            this.totalOffers = data.totalOffers;
            
        }
        else if (error) {
            console.error('error loading dashaboard', error);
        }
    }
}