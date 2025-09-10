import React from "react";
import { Route, Routes } from "react-router-dom";

import MainPage from "./pages/MainPage";
import TournamentData from './pages/TournamentData';
import AdminSettings from './pages/AdminSettings';
import AdminSettingsEvent from './pages/AdminSettingsEvent';
import Rules from './pages/Rules';
import ListOfRegisteredTeams from './pages/ListOfRegisteredTeams';

import sheetdb from './helpers/sheetdb';

function App() {
	const sheetDb = new sheetdb({ scriptId: "AKfycbxFKIaiGDWDygH1bqU0ojUjUPQDTQRWh-Q6Oys3d8Z1GZJCFz2ikGBLkqmo0oZrZ1Ig" });

	return (
		<Routes>
			<Route path="/" element={<MainPage />} />

			<Route path="/event/:recordIdParams" element={<TournamentData />} />
			<Route path="/event/rules/:recordIdParams" element={<Rules sheetDb={sheetDb} />} />
			
			<Route path="/admin-settings" element={<AdminSettings sheetDb={sheetDb} />} />
			<Route path="/admin-settings/result/:recordIdParams" element={<TournamentData admin={true} />} />
			<Route path="/admin-settings/registration" element={<ListOfRegisteredTeams sheetDb={sheetDb} />} />
			<Route path="/admin-settings/event/create-new" element={<AdminSettingsEvent sheetDb={sheetDb} />} />
			<Route path="/admin-settings/edit/:recordIdParams" element={<AdminSettingsEvent sheetDb={sheetDb} />} />
		</Routes>
	);
}

export default App;
