import { LightningElement } from 'lwc';

export default class ButtonVariant extends LightningElement {
  
    colors = ['neutral', 'inverse', 'base', 'destructive', 'success'];
    index = 0;

    changeColor() {
        const button = this.template.querySelector('lightning-button');
        if (button) {
            button.variant = this.colors[this.index];
            this.index = (this.index + 1) % this.colors.length;
        }
    }
 }
    
