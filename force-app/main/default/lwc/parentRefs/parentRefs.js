import { LightningElement } from 'lwc';

export default class ParentRefs extends LightningElement {
    show = true;
    getValues(){
        /*let childs = this.refs.ref1;
        console.log('First Name :'+childs.firstName);
        console.log('Last Name :'+childs.lastName);
        childs.displayName();

        let childs1 = this.refs.ref2;
        console.log('First Name :'+childs1.firstName);
        console.log('Last Name :'+childs1.lastName);
        childs1.displayName();

        let childs2 = this.refs.ref3;
        console.log('First Name :'+childs2.firstName);
        console.log('Last Name :'+childs2.lastName);
        childs2.displayName();*/

        /*for(let key in this.refs){
            let childs = this.refs[key];
            console.log('First Name :'+childs.firstName);
            console.log('Last Name :'+childs.lastName);
            childs.classList.add('slds-text-heading_large');
            childs.firstName = 'EE';
            childs.displayName();
        }*/

            let childs = this.refs.ref4;
            console.log('Values:'+childs.value);
            childs.value = 'Hi';
            childs.label = 'Type Here';
    
    }
}