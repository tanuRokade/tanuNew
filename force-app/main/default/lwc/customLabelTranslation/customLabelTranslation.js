import { LightningElement } from 'lwc';
import greeting_Eng from '@salesforce/label/c.Greeting_Eng';
import greeting_Hin from '@salesforce/label/c.Greeting_Hin';
import greeting_Mar from '@salesforce/label/c.Greeting_Mar';
import greeting_Guj from '@salesforce/label/c.Greeting_Guj';
import greeting_Pan from '@salesforce/label/c.Greeting_Pah';

export default class CustomLabelTranslation extends LightningElement {
    language = [{ label: 'English' , value : greeting_Eng},
          {label: 'Marathi' ,  value: greeting_Mar},
          {label: 'Hindi', value: greeting_Hin},
          {label: 'Gujrati' , value: greeting_Guj},
          {label: 'Punjabi' , value: greeting_Pan}
    ];

    greetingValue = greeting_Eng;

   /* languageMapping = {
        Eng : greeting_Eng,
        Mar : greeting_Mar,
        Hin : greeting_Hin,
        Guj : greeting_Guj,
        Paj : greeting_Pan
    };*/
    handleLanguage(event){
       // this.greetingValue = this.languageMapping[event.target.value];
       this.greetingValue = event.target.value;
    }
}