import { LightningElement } from 'lwc';

export default class CustomEventParent extends LightningElement {
    showValuechild(event){
        console.log('In Parent Component:  '+event.detail);
    }
}