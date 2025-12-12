#!/usr/bin/env python3
"""
Test specific case solutions
"""

import json
from solutions import load_case_database, load_case_solutions, demonstrate_investigation_workflow

def test_specific_cases():
    """Test the cases with known solutions"""
    cases_db = load_case_database()
    case_solutions = load_case_solutions()
    
    print("🧪 TESTING SPECIFIC CASE SOLUTIONS")
    print("=" * 50)
    
    # Test canteen cashbox theft
    canteen_case = next((case for case in cases_db["cases"]["easy"] 
                        if case["case_id"] == "canteen_cashbox_theft"), None)
    
    if canteen_case:
        print("🔍 Testing Canteen Cashbox Theft:")
        demonstrate_investigation_workflow(canteen_case)
        print()
    
    # Test library book theft
    library_case = next((case for case in cases_db["cases"]["easy"] 
                        if case["case_id"] == "library_book_theft"), None)
    
    if library_case:
        print("🔍 Testing Library Book Theft:")
        demonstrate_investigation_workflow(library_case)
        print()

if __name__ == "__main__":
    test_specific_cases()