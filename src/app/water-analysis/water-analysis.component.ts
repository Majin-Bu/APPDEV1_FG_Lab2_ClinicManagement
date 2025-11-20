import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-water-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './water-analysis.component.html',
  styleUrls: ['./water-analysis.component.css']
})
export class WaterAnalysis {

  date = signal('');
  sourceAddress = signal('');
  waterStatus = signal('');
  remarks = signal('');

  results: any[] = [];

  constructor(private firestore: Firestore) {
    const waterCollection = collection(this.firestore, 'water_analysis_results');
    collectionData(waterCollection, { idField: 'id' })
      .subscribe(data => {
        this.results = data;
      });
  }

  addResult() {
    const date = this.date();
    const sourceAddress = this.sourceAddress();
    const waterStatus = this.waterStatus();
    const remarks = this.remarks();

    if (date && sourceAddress && waterStatus) {
      const waterCollection = collection(this.firestore, 'water_analysis_results');
      addDoc(waterCollection, {
        date,
        sourceAddress,
        waterStatus,
        remarks
      });

      this.date.set('');
      this.sourceAddress.set('');
      this.waterStatus.set('');
      this.remarks.set('');
    }
  }

  deleteResult(id: string) {
    const waterDoc = doc(this.firestore, `water_analysis_results/${id}`);
    deleteDoc(waterDoc);
  }

  updateResult(id: string, updated: any) {
    const waterDoc = doc(this.firestore, `water_analysis_results/${id}`);
    updateDoc(waterDoc, updated);
  }

}
