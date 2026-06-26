import { LightningElement,api } from 'lwc';

export default class ButtonVariantChild extends LightningElement {
    @api buttonValue = ' ';

    @api dispalyValue(){
       alert(this.buttonValue);
    }
}