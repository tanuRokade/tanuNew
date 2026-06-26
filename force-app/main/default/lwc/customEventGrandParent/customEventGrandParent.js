
import { LightningElement } from 'lwc';

export default class CustomEventGrandParent extends LightningElement {
    showValuechild(event){
        console.log('In Grand Parent: '+event.detail);
        event.stopPropagation();
    }
}