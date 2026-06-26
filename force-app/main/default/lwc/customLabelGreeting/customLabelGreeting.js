import { LightningElement } from 'lwc';
import greeetingMessage from '@salesforce/label/c.Greeting';

export default class CustomLabelGreeting extends LightningElement {
    greetingProperty = greeetingMessage;
}