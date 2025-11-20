import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rabies-case',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rabies-case.component.html',
  styleUrls: ['./rabies-case.component.css']
})
export class RabiesCase {

  date = signal('');
  patientName = signal('');
  age = signal<number | null>(null);
  gender = signal('');
  animalType = signal('');
  rabiesStatus = signal('');
  treatmentGiven = signal('');

  cases: any[] = [];

  constructor(private firestore: Firestore) {
    const casesCollection = collection(this.firestore, 'rabies_cases');
    collectionData(casesCollection, { idField: 'id' })
      .subscribe(data => {
        this.cases = data;
      });
  }

  addCase() {
    const date = this.date();
    const patientName = this.patientName();
    const age = this.age();
    const gender = this.gender();
    const animalType = this.animalType();
    const rabiesStatus = this.rabiesStatus();
    const treatmentGiven = this.treatmentGiven();

    if (date && patientName && age && gender && animalType) {
      const casesCollection = collection(this.firestore, 'rabies_cases');
      addDoc(casesCollection, {
        date,
        patientName,
        age,
        gender,
        animalType,
        rabiesStatus,
        treatmentGiven
      });

      this.date.set('');
      this.patientName.set('');
      this.age.set(null);
      this.gender.set('');
      this.animalType.set('');
      this.rabiesStatus.set('');
      this.treatmentGiven.set('');
    }
  }

  deleteCase(id: string) {
    const caseDoc = doc(this.firestore, `rabies_cases/${id}`);
    deleteDoc(caseDoc);
  }

  updateCase(id: string, updated: any) {
    const caseDoc = doc(this.firestore, `rabies_cases/${id}`);
    updateDoc(caseDoc, updated);
  }

}
