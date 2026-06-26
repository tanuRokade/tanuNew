import { LightningElement } from 'lwc';

export default class CustomeventCaptureGrandParent extends LightningElement {
    renderedCallback(){
        this.template.addEventListener('childEvent',this.handleChildEvent.bind(this),true);//this true for capturing
    }
    handleChildEvent(event){
        console.log('In Grand Parent: '+event.detail);
    }
}