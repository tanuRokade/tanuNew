import { LightningElement } from 'lwc';

export default class QuerySelectorAllParent extends LightningElement {
    getValues(){
        let childs = this.template.querySelectorAll('.callChild');
       /* for(let i = 0; i < childs.length; i++){
            console.log('Fisrt Name : '+childs[i].firstName);
            console.log('Last Name :'+childs[i].lastName);
            childs[i].displayName();
        }*/

        childs.forEach(child =>{
            console.log('First Name :'+child.firstName);
            console.log('Last Name :'+child.lastName);
            child.displayName();
        });

       /* console.log('First Name: '+childs[0].firstName);
        console.log('Last Name: '+childs[0].lastName);
        childs[0].displayName();

        console.log('First Name :'+childs[1].firstName);
        console.log('Last Name :'+childs[1].lastName);
        childs[1].displayName();

        console.log('First Name :'+childs[2].firstName);
        console.log('Last Name :'+childs[2].lastName);
        childs[2].displayName();*/
    }
}