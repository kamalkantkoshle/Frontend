import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss'],
})
export class AdminDashboardComponent implements OnInit {
  totalUsers = 0;
  totalAmount = 0;
  members: any[] = [];
  displayedColumns: string[] = [
    'user_id',
    'name',
    'mobile_no',
    'email',
    'aadhar_no',
    'pan_no',
    'address',
    // 'image'
  ];
  dataSource = new MatTableDataSource<any>();

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getMembers();
  }

  getMembers() {
    this.http
      .get<any[]>('http://localhost:3000/api/registration')
      .subscribe((data) => {
        this.members = data;
        this.dataSource.data = data;
        this.totalUsers = data.length;

        // Example: sum amounts if available
        this.totalAmount = data.reduce(
          (sum, member) => sum + (member.amount || 0),
          0
        );
      });
  }

  onPageChange(event: PageEvent) {
    const startIndex = event.pageIndex * event.pageSize;
    const endIndex = startIndex + event.pageSize;
    this.members = this.members.slice(startIndex, endIndex);
  }
}
