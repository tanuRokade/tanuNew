import { LightningElement } from 'lwc';

export default class CustomEventCaptureParent extends LightningElement {
    renderedCallback(){
        this.template.addEventListener('childEvent',this.handleChildEvent.bind(this),true);
    }
    handleChildEvent(event){
        console.log('In Parent: '+event.detail);
    }
}