import { LightningElement } from 'lwc';

export default class CustomEventChild extends LightningElement {
    sendEvent(){
        this.dispatchEvent(new CustomEvent('childcomponet',{detail: 'Value from child componet',bubbles:true,composed:true}));
    }
}