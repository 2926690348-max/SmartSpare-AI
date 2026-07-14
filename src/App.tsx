/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ProcurementView from './components/ProcurementView';
import CostAnalysisView from './components/CostAnalysisView';
import TwinSimulatorView from './components/TwinSimulatorView';
import ConsultingBlueprintView from './components/ConsultingBlueprintView';

import { ViewType, SparePart, Equipment, MaintenanceLog, ActiveAlert, ProcurementSuggestion } from './types';
import { 
  INITIAL_SPARE_PARTS, 
  INITIAL_EQUIPMENTS, 
  INITIAL_MAINTENANCE_LOGS, 
  INITIAL_ALERTS, 
  getDynamicForecast, 
  generateProcurementSuggestions,
  USER_ROLES,
  AI_PRODUCT_NAMES
} from './mockData';

export default function App() {
  const [currentView, setView] = useState<ViewType>('dashboard');
  const [selectedBrandIdx, setSelectedBrandIdx] = useState<number>(0);
  const [selectedRoleIdx, setSelectedRoleIdx] = useState<number>(0);

  // Twin Simulator Environment States
  const [seasonFactor, setSeasonFactor] = useState<number>(1.0);
  const [loadFactor, setLoadFactor] = useState<number>(1.0);
  const [wearFactor, setWearFactor] = useState<number>(1.0);

  // Entities state
  const [parts, setParts] = useState<SparePart[]>(INITIAL_SPARE_PARTS);
  const [equipments, setEquipments] = useState<Equipment[]>(INITIAL_EQUIPMENTS);
  const [logs, setLogs] = useState<MaintenanceLog[]>(INITIAL_MAINTENANCE_LOGS);
  const [alerts, setAlerts] = useState<ActiveAlert[]>(INITIAL_ALERTS);

  // State for procurement suggestions
  const [suggestions, setSuggestions] = useState<ProcurementSuggestion[]>([]);

  // Calculate dynamic demand forecast on any environment variable change
  const forecastData = useMemo(() => {
    return getDynamicForecast(seasonFactor, loadFactor, wearFactor);
  }, [seasonFactor, loadFactor, wearFactor]);

  // Synchronize suggestions based on the forecast data
  // We keep approved or rejected items intact, and only auto-calculate draft ones
  useEffect(() => {
    const rawSuggestions = generateProcurementSuggestions(forecastData, parts);
    
    setSuggestions((prevSuggestions) => {
      // If suggestions are empty (e.g. on initial mount), load all raw suggestions
      if (prevSuggestions.length === 0) {
        return rawSuggestions;
      }

      // Merge: Keep approved/rejected items from state, update draft items with newly calculated quantities
      return rawSuggestions.map((raw) => {
        const existing = prevSuggestions.find((p) => p.id === raw.id);
        if (existing && existing.status !== 'draft') {
          return existing; // Keep approved or rejected state untouched
        }
        return raw; // Update draft quantity and reason
      });
    });
  }, [forecastData, parts]);

  // Handle Mitigate Alert Action
  const handleResolveAlert = (alertId: string) => {
    setAlerts(prev => prev.map(al => {
      if (al.id === alertId) {
        return { ...al, solved: true };
      }
      return al;
    }));

    // If resolving a spare part stockout alert, simulate procurement boost in stock for preview realism!
    const targetedAlert = alerts.find(a => a.id === alertId);
    if (targetedAlert && targetedAlert.type === 'stock' && targetedAlert.targetId) {
      setParts(prevParts => prevParts.map(part => {
        if (part.id === targetedAlert.targetId) {
          return {
            ...part,
            currentStock: part.minSafetyStock + 5 // Stock refilled above safety limits
          };
        }
        return part;
      }));
    }
  };

  // Handle PO Requisition Approval submission
  const handleSubmitApproval = (submittedList: ProcurementSuggestion[]) => {
    // Dynamically increase in-transit quantity of parts in stock system to represent real logistics flow!
    setParts(prevParts => prevParts.map(part => {
      const submittedPart = submittedList.find(s => s.partId === part.id);
      if (submittedPart) {
        return {
          ...part,
          inTransitQty: part.inTransitQty + submittedPart.qty
        };
      }
      return part;
    }));

    // Reset approved items back to zero suggestions as they are now in-transit
    setSuggestions(prev => prev.map(sug => {
      const isSubmitted = submittedList.find(s => s.id === sug.id);
      if (isSubmitted) {
        return {
          ...sug,
          qty: 0,
          totalAmount: 0,
          status: 'draft',
          predictedReason: '已于 2026-07-14 提单采购中，在途库存已核增。'
        };
      }
      return sug;
    }));
  };

  const activeAlertsCount = alerts.filter(al => !al.solved).length;
  const currentRole = USER_ROLES[selectedRoleIdx];

  return (
    <div id="app-container" className="flex h-screen overflow-hidden bg-slate-900 font-sans antialiased text-slate-800">
      
      {/* Consulting Sidebar Column */}
      <Sidebar
        currentView={currentView}
        setView={setView}
        selectedBrandIdx={selectedBrandIdx}
        setSelectedBrandIdx={setSelectedBrandIdx}
        selectedRoleIdx={selectedRoleIdx}
        setSelectedRoleIdx={setSelectedRoleIdx}
        activeAlertsCount={activeAlertsCount}
      />

      {/* Primary Workspace Panel */}
      <main id="main-workspace" className="flex-1 flex flex-col h-screen overflow-hidden">
        {currentView === 'dashboard' && (
          <DashboardView
            parts={parts}
            equipments={equipments}
            alerts={alerts}
            forecastData={forecastData}
            setView={setView}
            resolveAlert={handleResolveAlert}
            selectedRoleTitle={currentRole.title}
          />
        )}

        {currentView === 'procurement' && (
          <ProcurementView
            suggestions={suggestions}
            setSuggestions={setSuggestions}
            parts={parts}
            onSubmitApproval={handleSubmitApproval}
            selectedRoleTitle={currentRole.title}
          />
        )}

        {currentView === 'cost' && (
          <CostAnalysisView
            equipments={equipments}
            logs={logs}
            parts={parts}
            selectedRoleTitle={currentRole.title}
          />
        )}

        {currentView === 'simulator' && (
          <TwinSimulatorView
            seasonFactor={seasonFactor}
            setSeasonFactor={setSeasonFactor}
            loadFactor={loadFactor}
            setLoadFactor={setLoadFactor}
            wearFactor={wearFactor}
            setWearFactor={setWearFactor}
            forecastData={forecastData}
            parts={parts}
          />
        )}

        {currentView === 'consulting' && (
          <ConsultingBlueprintView />
        )}
      </main>

    </div>
  );
}
