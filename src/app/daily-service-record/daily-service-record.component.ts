import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-daily-service-record',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './daily-service-record.component.html',
  styleUrls: ['./daily-service-record.component.css']
})
export class DailyServiceRecord {

  date = signal('');
  patientName = signal('');
  age = signal<number | null>(null);
  gender = signal('');
  sicknessDiagnosed = signal('');
  treatmentProvided = signal('');
  attendingPhysician = signal('');

  records: any[] = [];

  constructor(private firestore: Firestore) {
    const recordCollection = collection(this.firestore, 'daily_service_records');
    collectionData(recordCollection, { idField: 'id' })
      .subscribe(data => {
        this.records = data;
      });
  }

  addRecord() {
    const date = this.date();
    const patientName = this.patientName();
    const age = this.age();
    const gender = this.gender();
    const sicknessDiagnosed = this.sicknessDiagnosed();
    const treatmentProvided = this.treatmentProvided();
    const attendingPhysician = this.attendingPhysician();

    if (date && patientName && age && gender) {
      const recordCollection = collection(this.firestore, 'daily_service_records');
      addDoc(recordCollection, {
        date,
        patientName,
        age,
        gender,
        sicknessDiagnosed,
        treatmentProvided,
        attendingPhysician
      });

      this.date.set('');
      this.patientName.set('');
      this.age.set(null);
      this.gender.set('');
      this.sicknessDiagnosed.set('');
      this.treatmentProvided.set('');
      this.attendingPhysician.set('');
    }
  }

  deleteRecord(id: string) {
    const recordDoc = doc(this.firestore, `daily_service_records/${id}`);
    deleteDoc(recordDoc);
  }

  updateRecord(id: string, updated: any) {
    const recordDoc = doc(this.firestore, `daily_service_records/${id}`);
    updateDoc(recordDoc, updated);
  }

}
