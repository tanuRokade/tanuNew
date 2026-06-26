import { LightningElement,api } from 'lwc';

export default class ChildRefs extends LightningElement {
    @api firstName = 'Tanu';
    @api lastName = 'Rokade';

    @api
    displayName(){
        alert(this.firstName);
    }
}