import { LightningElement } from 'lwc';

export default class CustomEventCaptureChild extends LightningElement {
    sendData(){
        this.dispatchEvent(new CustomEvent('childEvent',{detail:"value from child componet", bubbles:true,composed:true}));
    }
}