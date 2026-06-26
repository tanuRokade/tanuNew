import { LightningElement } from 'lwc';

export default class CutomEventGrateGrandParent extends LightningElement {
    showValuechild(event){
        console.log('In Great  Grand Parent: '+event.detail);
    }
}