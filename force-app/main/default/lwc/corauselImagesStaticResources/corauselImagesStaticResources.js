
import { LightningElement } from 'lwc';
import carauselImage from '@salesforce/resourceUrl/corauselImages';

export default class CorauselImagesStaticResources extends LightningElement {
    images = [carauselImage + '/images.jpg' , carauselImage + '/images2.jpg' , carauselImage + '/image3.jpg'];
}