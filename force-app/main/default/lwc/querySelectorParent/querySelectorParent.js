import { LightningElement } from 'lwc';

export default class QuerySelectorParent extends LightningElement {
getValues(){
    let child = this.template.querySelector('c-query-selector-child');
    console.log('First Name: '+child.firstName);
    console.log('Last Name : '+child.lastName);
    child.displayFirstName();
   }
}