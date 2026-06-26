import { LightningElement, api } from 'lwc';

export default class QuerySelectorChild extends LightningElement {
    @api firstName = 'Tanu';
    @api lastName = 'Rokade';

    @api
   displayFirstName(){
        alert(this.firstName);
        alert(this.lastName);
    }
}