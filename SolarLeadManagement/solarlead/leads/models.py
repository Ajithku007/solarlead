from email.policy import default

from django.db import models

# Create your models here.
# lead model
class Leads(models.Model):
    property_choices=[('Residential','Residential'),
                      ('Commercial', 'Commercial'),
                      ('Industrial', 'Industrial')
                      ]
    source_choices=[
        ('Website', 'Website'),
        ('Referral', 'Referral'),
        ('Walk_in', 'Walk_in'),
        ('Social_media', 'Social_media'),
    ]

    status_choices=[
        ('New_lead', 'New_lead'),
        ('Contacted', 'Contacted'),
        ('Site_visit_scheduled', 'Site_visit_scheduled'),
        ('Proposal_sent', 'Proposal_sent'),
        ('Won', 'Won'),
        ('Lost', 'Lost'),

    ]

    full_name=models.CharField(max_length=50)
    phone_number=models.CharField(max_length=10)
    email=models.EmailField()
    location=models.CharField(max_length=100)
    property_type=models.CharField(max_length=30,choices=property_choices)
    estimated_system_size=models.IntegerField()
    source=models.CharField(max_length=50,choices=source_choices)
    status=models.CharField(max_length=50,choices=status_choices,default='New_lead')
    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.full_name