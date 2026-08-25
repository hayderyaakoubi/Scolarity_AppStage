package scolarite.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


import scolarite.Models.Etudiants;
import scolarite.Repositories.EtudiantRepositorie;

@Service
@Transactional
public class EtudiantService {
	@Autowired
	EtudiantRepositorie etudiantrep;
	
	// AddEtudiant
	public Etudiants Ajout(Etudiants etudiant) {
		return etudiantrep.save(etudiant);
	}
	
	// GetEtudiant
		public List<Etudiants> Afficher() {
			return (List<Etudiants>) etudiantrep.findAll();
		}
		public Etudiants login(String cin) {
			return etudiantrep.findByNumCin(cin);
		}
		
		

}
