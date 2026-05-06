import { LightningElement } from 'lwc';
import { loadStyle } from 'lightning/platformResourceLoader';
import BRAND_TOKENS from '@salesforce/resourceUrl/brandTokens';

export default class MyFirstComponent extends LightningElement {
    connectedCallback() {
        loadStyle(this, BRAND_TOKENS);
    }
}
