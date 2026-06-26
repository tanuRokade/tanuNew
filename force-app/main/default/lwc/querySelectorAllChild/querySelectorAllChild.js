import { LightningElement,api } from 'lwc';

export default class QuerySelectorAllChild extends LightningElement {
    @api firstName = 'Tanushri';
    @api lastName = 'Rokade';

    @api
    displayName(){
        alert(this.firstName);
        //alert(this.lastName);
    }
}