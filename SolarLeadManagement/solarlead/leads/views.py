from rest_framework import viewsets
from leads.serializer import LeadSerializer
from .models import Leads

# Create your views here.
class LeadView(viewsets.ModelViewSet):
    queryset=Leads.objects.all().order_by('created_at')
    serializer_class=LeadSerializer