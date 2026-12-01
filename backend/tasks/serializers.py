from rest_framework import serializers
from .models import Task

class TaskSerializer(serializers.ModelSerializer):
    due_date = serializers.DateField(required=False, allow_null=True)

    class Meta:
        model = Task
        fields = ['id', 'title', 'description', 'status', 'priority', 'due_date', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']

    def to_internal_value(self, data):
        # The React date input sends an empty string when no due date is selected.
        if hasattr(data, 'copy') and data.get('due_date') == '':
            data = data.copy()
            data['due_date'] = None
        return super().to_internal_value(data)
