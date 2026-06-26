import {
    LightningElement
} from 'lwc';
import {
    FlowNavigationNextEvent,
} from 'lightning/flowSupport';


export default class FormReportValidity extends LightningElement {
    handleButton() {
        let submit = true;
        for (let key in this.refs) {
            let ref = this.refs[key];


            switch (key) {
                case 'firstName':
                    if (!ref.value || ref.value === '' || ref.value === ' ') {
                        ref.setCustomValidity('Please enter a firts name');
                        ref.reportValidity();
                        submit = false;
                    } else {
                        ref.setCustomValidity('');
                        ref.reportValidity();
                    }

                    break;

                case 'middleName':
                    if (!ref.value || ref.value === '' || ref.value === ' ') {
                        ref.setCustomValidity('Please enter a middle name');
                        ref.reportValidity();
                        submit = false;
                    } else {
                        ref.setCustomValidity('');
                        ref.repportValidity();
                    }

                    case 'lastName':
                        if (!ref.value || ref.value === '' || ref.value === ' ') {
                            ref.setCustomValidity('Plase enter a last Name');
                            ref.reportValidity();
                            submit = false;
                        } else {
                            ref.setCustomValidity('');
                            ref.repportValidity();
                        }

                        break;

                    case 'phone':
                        if (!ref.value || ref.value === '' || ref.value === ' ' || ref.value.length !== 10) {
                            ref.setCustomValidity('Please enter a valid phone number');
                            ref.reportValidity();
                            submit = false;
                        } else {
                            ref.setCustomValidity('');
                            ref.reportValidity();
                        }
                        break;

                    case 'email':
                        if (!ref.value || ref.value === '' || ref.value === ' ' || !ref.value.includes('@') || !ref.value.includes('gmail') || !ref.value.includes('.') || !ref.value.includes('com')) {
                            ref.setCustomValidity('Plaese enter a valid email');
                            ref.reportValidity();
                            submit = false;
                        } else {
                            ref.setCustomValidity('');
                            ref.reportValidity();

                        }
                        break;

                    default:
            }

            if (submit) {
                let nextEvent = new FlowNavigationNextEvent();
                this.dispatchEvent(nextEvent);
            }
    

        }

      



    }
}